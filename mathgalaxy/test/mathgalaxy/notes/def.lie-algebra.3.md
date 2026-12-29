# Lie 代数　`def.lie-algebra`　·　说明
根 `../`

**各方向用到的假设**（反称与交替的等价有特征限制）：
- 实 Lie 代数 $\implies$ 双线性、反称和 Jacobi：定义展开；Jacobi 与 $\operatorname{ad}_X$ 为导子互相改写只用双线性及反称。
- 交替 $[X,X]=0$ $\implies$ 反称：展开 $[X+Y,X+Y]$，任意特征均成立。
- 反称 $\implies$ 交替：在实数域上可由 $2[X,X]=0$ 得出；特征二中一维括号 $[e,e]=e$ 反称却不交替，因此单凭反称不能替代交替条件。
- 结合代数 $\implies$ 交换子 Lie 代数：Jacobi 恒等式用到原乘法的结合律，见 `prop.commutator-lie-algebra`。反称本身不推出 Jacobi 恒等式。
