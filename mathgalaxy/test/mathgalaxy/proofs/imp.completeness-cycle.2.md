# 从确界到二分法，再由 Cauchy 完备性构造确界
`imp.completeness-cycle` · 推出 · strong 边 · 根 `../`

`def.ordered-field` 有序域 + `def.bound` 界与确界 + `def.abs` 绝对值 |x| → `thm.completeness-equivalent` 完备性的六条等价

各步都由规则唯一确定，不需要选择公理。
(4) 推出 (5)。Cauchy 列的尾部与某一固定项距离小于一，合并有限个初始项得有界性。取收敛子列，给定正误差，在 Cauchy 尾部中选一个与子列极限相距小于半个误差的子列项，尾部的两项之差也控制在半个误差内，三角不等式即给全列收敛。
(5) 与 (6) 等价。每个 $1/k$ 都是正误差。反过来，任给 $\varepsilon\in K$ 且 $\varepsilon>0$，由阿基米德性可取正整数 $k>1/\varepsilon$，于是 $1/k<\varepsilon$。因此无论估计 $|x_m-x_n|$ 还是 $|x_n-x|$，只检验这些误差就够了。
(6) 推出 (1)。取非空有上界集合 $S$，以某个元素减一为 $a_0$，以任一上

> 续见 proofs/imp.completeness-cycle.3.md
