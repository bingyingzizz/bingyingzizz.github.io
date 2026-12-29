# 逆像保持终对象及其余积
`imp.inverse-image-constant-sheaf` · 推出 · strong 边 · 根 `../`

`def.topos-morphism` 拓扑斯的态射 + `prop.constant-sheaf-adjunction` 常层的伴随 + `def.product` 积 / 余积 + `def.constant-sheaf` 常层 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 → `prop.inverse-image-constant-sheaf` 常层沿拉回不变

由常层的伴随公式，从 $\overline E$ 到任意层的态射相当于 $E$ 族全局截面，故 $\overline E\cong\coprod_{e\in E}\mathbf1$。逆像左正合，保终对象。它又是左伴随：从 $f^{-1}(\coprod_E\mathbf1)$ 到 $B$ 的态射对应从各 $\mathbf1$ 到 $f_*B$ 的态射族，亦即各 $f^{-1}\mathbf1$ 到 $B$ 的态射族。由余积的万有性质，得到 $f^{-1}\overline E\cong\coprod_E\mathbf1\cong\overline E$。
