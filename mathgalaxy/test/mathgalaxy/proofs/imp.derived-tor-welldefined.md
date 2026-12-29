# 张量保留比较映射之间的链同伦
`imp.derived-tor-welldefined` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.opposite-ring` 反环 + `thm.mod-enough-projectives` 足够多投射对象 + `thm.comparison-theorem` 比较定理 + `prop.resolution-homotopy` 消解的同伦唯一性 → `prop.tor-welldefined` 挠积的良定义性

将右 $R$-模看成左 $R^{\mathrm{op}}$-模，作用为 $r^{\mathrm{op}}m=mr$。对反环应用 `thm.mod-enough-projectives` 即得右模的投射消解。给定右模映射 $u:M\to M'$ 和左模映射 $v:N\to N'$，取 $M,M'$ 的投射消解 $P,P'$。由 `thm.comparison-theorem`，可提升 $u$ 为链映射 $f:P\to P'$。在 `def.tor` 的两个复形之间用 $f\otimes v$ 诱导同调映射。

> 续见 proofs/imp.derived-tor-welldefined.2.md
