# 用自然同构共轭态射映射
`imp.nat-iso-invariants` · 推出 · strong 边 · 根 `../`

`def.natural-transformation` 自然变换 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.essentially-surjective` 本质满 + `def.cat-equivalence` 范畴等价 → `prop.nat-iso-invariants` 自然同构不改变函子的性质

设 $\eta:F\to F'$ 为自然同构。对 $f:X\to Y$，自然性给出 $F'(f)=\eta_YF(f)\eta_X^{-1}$。映射 $h\mapsto\eta_Yh\eta_X^{-1}$ 是 $\operatorname{Hom}(F(X),F(Y))$ 到 $\operatorname{Hom}(F'(X),F'(Y))$ 的双射，所以两个函子在态射集上诱导的映射同时单、同时满、同时双。

由 $\eta_X:F(X)\cong F'(X)$，一个对象同构于某个 $F(X)$ 当且仅当它同构于某个 $F'(X)$。两者的本质像相同，故同时本质满。

若 $G$ 为 $F$ 的拟逆，则分量 $G(\eta_X^{-1})$ 与 $\eta_{G(Y)}^{-1}$ 分别给出自然同构 $GF'\cong GF$ 和 $F'G\cong FG$。再与 $GF$、$FG$ 到恒等函子的自然同构复合，便知 $G$ 也是 $F'$ 的拟逆。交换两函子即得反向结论。∎
