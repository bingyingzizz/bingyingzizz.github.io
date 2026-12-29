# 用右正合与有限生成理想检验比较五种平坦条件
`imp.flat-equivalences` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `thm.lambek` 只需有限生成理想 + `def.tor` 挠积 + `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据 → `prop.flat-equivalences` 平坦的等价说法

反过来，(3) 可取 $M=R/I$，(4) 可直接限制到有限生成理想。若 (5) 成立，取有限生成理想 $I$ 与 $0\to I\to R\to R/I\to0$；$R/I$ 有限表示，因为可用 $I$ 的有限组生成元给出关系。由于 $R\otimes_R N\cong N$ 由 $r\otimes x\mapsto rx$ 给出（逆为 $x\mapsto1\otimes x$），这里的张量单射正是乘法 $I\otimes_R N\to N$。三种情形均可应用`thm.lambek`推出 (1)。

> 选择理想或投射消解来计算，取决于能否显式写出乘法映射或消解中的微分。
