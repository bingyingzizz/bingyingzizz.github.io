# 用原像的唯一性验证逆映射的线性
`imp.linear-inverse` · 推出 · strong 边 · 根 `../`

`def.linear-isomorphism` 线性同构 + `prop.bijection-inverse` 双射与双侧逆 + `def.linear-map` 线性映射 → `prop.linear-inverse` 线性同构的逆

若 $T$ 是线性同构，它就是双射。由 `prop.bijection-inverse`，它有唯一的双侧逆 $S$。任取 $y,z\in W$ 和标量 $a$。由线性映射的定义，$T(aS(y)+S(z))=ay+z$。对等式两边作用 $S$，得 $aS(y)+S(z)=S(ay+z)$，所以 $S$ 也线性。反之，若有这样的 $S$，同一双射判据给出 $T$ 是双射，故它是线性同构。

> 线性映射是线性同构恰好当它有线性的双侧逆，且这个逆唯一。
