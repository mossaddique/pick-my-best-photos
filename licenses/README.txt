The photo picker uses heic-to 1.6.7 as a separately loaded fallback
for HEIC and HEIF decoding. It runs locally and is licensed under LGPL-3.0.
The library notice is in heic-to.txt. The source and compiler build scripts
are available at https://github.com/hoppergee/heic-to/tree/78345a3fcdb4a1d70d513fce2646aeff0127f7ba
and in the pinned npm package https://www.npmjs.com/package/heic-to/v/1.6.7.
The project lockfile pins this version. Replace the dependency in the
website source and build with Bun to use a modified compatible version.
