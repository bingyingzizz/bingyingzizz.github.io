# 帧丛　`def.frame-bundle`　·　续页（第 2 页）
[在星图里打开](../#n=def.frame-bundle)　·　第 1 页 [nodes/def.frame-bundle.md](./def.frame-bundle.md)

## 陈述（续）
向量丛的纤维有指定的零向量，却通常没有指定的有序基。帧丛收集每个点上所有可能的有序基，使每条纤维成为一个右挠集。

设 $\pi : E \to M$ 是秩 $k$ 的光滑实向量丛。**帧丛** $\mathrm{Fr}(E) \to M$ 在 $p$ 处的纤维由 $E_p$ 的所有有序基组成。以标准基的像标识线性同构，可写成

$$\mathrm{Fr}(E)_p=\operatorname{Iso}_{\mathbb R}(\mathbb R^k,E_p).$$

各纤维的不交并给出 $\mathrm{Fr}(E) := \bigsqcup_{p} \mathrm{Fr}(E)_{p}$，投影取「忘记基、只留 $p$」。

**结构**：$\mathrm{GL}(k,\mathbb{R})$ 在右侧自由作用（换一组基就是右乘一个可逆矩阵 $A$），

$$(e_{1}, \ldots, e_{k})\cdot A := \Bigl(\sum_{i} e_{i}A_{i1}, \ldots, \sum_{i} e_{i}A_{ik}\Bigr) ,$$
用向量丛平凡化诱导的帧坐标赋予光滑结构，具体换图及主丛性质见 `prop.frame-associated-equivalence`。

> 续见 [nodes/def.frame-bundle.3.md](./def.frame-bundle.3.md)
