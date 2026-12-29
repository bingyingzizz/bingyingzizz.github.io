# 把真值条件改写成赋值集合上的递归
`imp.satisfaction-well-defined` · 推出 · strong 边 · 根 `../`

`lem.unique-readability` 唯一可读性 + `def.satisfaction` 满足关系 → `prop.satisfaction-well-defined` 满足关系的存在唯一性

**满足关系。** 项的值已经确定。取 $X$ 为 $E$ 的幂集。令原子公式对应使它按规定成立的赋值的集合。对 $U,W\in X$ 和变元 $x$，令
$$\begin{aligned}
N(U)&=E\setminus U,\\
C(U,W)&=U\cap W,\\
Q_x(U)&=\{s\in E:\forall a\in A,\ s[x\mapsto a]\in U\}.
\end{aligned}$$
由唯一可读性中关于公式的递归定义，存在唯一映射 $F$，它取原子公式的这些值，并与 $N$、$C$、$Q_x$ 相容。规定 $\mathfrak A\models\varphi[s]$ 当且仅当 $s\in F(\varphi)$，三个递归等式便逐条化为否定、合取和全称公式的满足条件，故所求关系存在。

反过来，任何满足各条规定的关系都给出映射 $\varphi\mapsto\{s\in E:\mathfrak A\models\varphi[s]\}$，它满足同样的递归等式，因而等于 $F$。故满足关系唯一。∎
