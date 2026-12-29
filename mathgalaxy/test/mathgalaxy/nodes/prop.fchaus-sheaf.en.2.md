# Sheaves on Finite Compact Hausdorff Spaces　`prop.fchaus-sheaf`
English entry · root `../`
[in graph](../#n=prop.fchaus-sheaf)　·　[Chinese page (authoritative)](./prop.fchaus-sheaf.md)

## Statement · **draft**
Equip $\mathbf{FCHaus}$ with the finite disjoint-decomposition covers in `prop.fchaus-pretopology`. Let $X$ be a presheaf of sets on $\mathbf{FCHaus}$. Then $X$ is a sheaf $\iff$ it **sends finite coproducts to finite products**, i.e. for every finite family the canonical map $X(\coprod_i F_i)\to\prod_i X(F_i)$ is bijective. The empty family is included.

## Notes · **reviewed**
Preserving finite products here means that the functor $X:\mathbf{FCHaus}^{\mathrm{op}}\to\mathbf{Set}$ preserves finite products in the opposite category. In particular, $X(\emptyset)$ must be a singleton.

> continued in nodes/prop.fchaus-sheaf.en.3.md
