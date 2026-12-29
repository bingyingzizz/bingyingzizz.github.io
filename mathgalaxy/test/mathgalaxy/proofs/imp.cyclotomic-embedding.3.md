# 以生成元的像记录自同构
`imp.cyclotomic-embedding` · 推出 · strong 边 · 根 `../`

`prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `prop.cyclic-automorphisms` 有限循环群的自同构群 → `prop.cyclotomic-embedding` 添入单位根的 Galois 群

由有限循环群的自同构群定理，单位根群的每个自同构唯一对应一个可逆剩余类 $[a]$，作用为 $\zeta\mapsto\zeta^a$。把上述限制与这个同构复合即得所求单射。若换用另一生成元 $\eta=\zeta^b$，则 $\sigma(\eta)=\sigma(\zeta)^b=\eta^a$，故得到的剩余类与本原根的选择无关。目标群交换，所以 Galois 群也交换。$n=1$ 时唯一的单位根是 $1$，两侧都是平凡群。

> $n$ 在 $F$ 中非零时，添入全部 $n$ 次单位根得到阿贝尔扩张，其 Galois 群嵌入模 $n$ 的单位群。
