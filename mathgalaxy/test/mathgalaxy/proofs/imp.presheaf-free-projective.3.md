# 在表示对象处求值保持满射
`imp.presheaf-free-projective` · 推出 · strong 边 · 根 `../`

`prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `def.projective-object` 投射 / 内射对象 + `ax.choice` 选择公理 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.presheaf-free-projective` 可表自由阿贝尔预层投射

对备注中的求和映射 $s:\mathbb Z^2\to\mathbb Z$，从限制同态为 $1_{\mathbb Z^2}$ 的阿贝尔群预层到它取分量 $(1_{\mathbb Z^2},s)$。两分量均满，故逐分量可右消去，所得自然变换是满态射。若目标投射，提升其恒等态射便得到截面。截面的第一分量只能为恒等，第二分量 $t$ 由自然性须满足 $ts=1_{\mathbb Z^2}$，但 $s(1,-1)=0$，矛盾。
