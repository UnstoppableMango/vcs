{
  description = "A Nix flake";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
    systems.url = "github:UnstoppableMango/nix-systems";

    flake-parts = {
      url = "github:hercules-ci/flake-parts";
      inputs.nixpkgs-lib.follows = "nixpkgs";
    };

    pulumi-provider-git = {
      url = "github:UnstoppableMango/pulumi-provider-git";
      inputs.nixpkgs.follows = "nixpkgs";
      inputs.flake-parts.follows = "flake-parts";
      inputs.systems.follows = "systems";
      inputs.treefmt-nix.follows = "treefmt-nix";
      inputs.pulumi2nix.inputs.flake-parts.follows = "flake-parts";
      inputs.pulumi2nix.inputs.systems.follows = "systems";
      inputs.pulumi2nix.inputs.treefmt-nix.follows = "treefmt-nix";
    };

    pulumipkgs = {
      url = "github:unmango/pulumipkgs";
      inputs.nixpkgs.follows = "nixpkgs";
      inputs.flake-parts.follows = "flake-parts";
      inputs.systems.follows = "systems";
      inputs.treefmt-nix.follows = "treefmt-nix";
      inputs.pulumi2nix.inputs.flake-parts.follows = "flake-parts";
      inputs.pulumi2nix.inputs.systems.follows = "systems";
      inputs.pulumi2nix.inputs.treefmt-nix.follows = "treefmt-nix";
    };

    mangopkgs = {
      url = "github:unmango/pkgs";
      inputs.nixpkgs.follows = "nixpkgs";
      inputs.flake-parts.follows = "flake-parts";
      inputs.systems.follows = "systems";
      inputs.treefmt-nix.follows = "treefmt-nix";
    };

    mynix = {
      url = "github:UnstoppableMango/nix";
      inputs.nixpkgs.follows = "nixpkgs";
      inputs.flake-parts.follows = "flake-parts";
      inputs.systems.follows = "systems";
      inputs.treefmt-nix.follows = "treefmt-nix";
    };

    treefmt-nix = {
      url = "github:numtide/treefmt-nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    inputs@{ flake-parts, ... }:
    flake-parts.lib.mkFlake { inherit inputs; } {
      systems = import inputs.systems;

      imports = with inputs; [
        systems.flakeModule or { }
        treefmt-nix.flakeModule
        mynix.flakeModules.ci
      ];

      perSystem =
        {
          inputs',
          pkgs,
          system,
          ...
        }:
        let
          gitProvider = inputs'.pulumi-provider-git.packages;

          pluginVersions = {
            COMMAND_PLUGIN_VERSION = pkgs.pulumiPackages.command.version;
            GITHUB_PLUGIN_VERSION = pkgs.pulumiPackages.github.version;
            GITLAB_PLUGIN_VERSION = pkgs.pulumiPackages.gitlab.version;
            GIT_PLUGIN_VERSION = gitProvider.default.version;
          };

          checkPulumiPlugins = pkgs.writeShellApplication {
            name = "check-pulumi-plugins";
            runtimeInputs = [ pkgs.jq ];
            runtimeEnv = pluginVersions;
            text = builtins.readFile ./scripts/check-pulumi-plugins.sh;
          };

          syncPulumiSdks = pkgs.writeShellApplication {
            name = "sync-pulumi-sdks";
            runtimeInputs = [ pkgs.bun ];
            runtimeEnv = pluginVersions;
            text = builtins.readFile ./scripts/sync-pulumi-sdks.sh;
          };
        in
        {
          _module.args.pkgs = import inputs.nixpkgs {
            inherit system;
            overlays = [ inputs.pulumipkgs.overlays.default ];
          };

          devShells.default = pkgs.mkShellNoCC {
            packages =
              (with pkgs; [
                azure-cli
                gh
                glab
                bun
                gnumake
                nixfmt
                pulumi
              ])
              ++ (with pkgs.pulumiPackages; [
                pulumi-bun
                command
                github
                gitlab
              ])
              ++ [
                gitProvider.default
                checkPulumiPlugins
                syncPulumiSdks
                inputs'.mangopkgs.packages.graphify
              ];

            shellHook = ''
              check-pulumi-plugins || true
            '';
          };

          ci.fixup = {
            runtimeInputs = [ syncPulumiSdks ];
            steps = [ "sync-pulumi-sdks" ];
          };

          treefmt.programs = {
            nixfmt.enable = true;
          };
        };
    };
}
