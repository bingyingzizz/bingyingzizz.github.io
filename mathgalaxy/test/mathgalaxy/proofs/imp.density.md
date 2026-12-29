# 逐点归并余极限中的代表元
`imp.density` · 推出 · strong 边 · 根 `../`

`prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `lem.yoneda` 米田引理 + `def.slice-category` 切片范畴 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `thm.density` 稠密性定理

由米田引理，$s\in T(X)$ 对应的 $h_X\to T$ 在 $Y$ 处把 $u:Y\to X$ 送到 $T(u)(s)$。切片中的态射 $f:(X,s)\to(X',s')$ 满足 $T(f)(s')=s$，故这些映射组成余锥。

> 续见 proofs/imp.density.2.md
