# 用满性提升切片中的箭头
`imp.slice-fully-faithful-mono` · 推出 · strong 边 · 根 `../`

`def.mono` 单态射与满态射 + `def.slice-category` 切片范畴 + `def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.slice-fully-faithful-mono` 单态射的切片刻画

后复合 $f$ 在态射集上是包含，故忠实。给定 $a:A\to Y$ 与 $b:B\to Y$，若 $v:A\to B$ 满足 $fbv=fa$，则当 $f$ 单时可消去 $f$ 得 $bv=a$。所以函子满。

反过来，若函子满且 $fg=fh$，其中 $g,h:A\to Y$，则 $h:(A,fg)\to(Y,f)$ 是 $X$ 上的态射。满性使它提升为 $(A,g)\to(Y,1_Y)$ 的态射，其底层箭头仍为 $h$，故 $1_Yh=g$。这就证明了单性。对反范畴应用此结论得到满态射的判据。
