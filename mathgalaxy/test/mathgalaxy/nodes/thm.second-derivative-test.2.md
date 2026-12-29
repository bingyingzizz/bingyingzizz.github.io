# 极值判别（Hessian 判据）　`thm.second-derivative-test`　·　续页（第 2 页）
[在星图里打开](../#n=thm.second-derivative-test)　·　第 1 页 [nodes/thm.second-derivative-test.md](./thm.second-derivative-test.md)

## 陈述（续）
设 $U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}$ 是 $C^{2}$，$a \in U$ 是**临界点**（$\nabla f(a) = 0$）。则

- $H_f(a)$ **正定** $\implies$ $a$ 是 $f$ 的局部严格极小点；
- $H_f(a)$ **负定**（即 $-H_f(a)$ 为正定矩阵） $\implies$ $a$ 是 $f$ 的局部严格极大点；
- $H_f(a)$ **不定**（同时有正、负特征值）$\implies$ $a$ 既非局部极小也非局部极大（**鞍点**）；
- $H_f(a)$ 半正定或半负定（即 $-H_f(a)$ 为半正定矩阵）且有零特征值时，单凭 Hessian 一般不能确定是否有极值。

> 续见 [nodes/thm.second-derivative-test.3.md](./thm.second-derivative-test.3.md)
