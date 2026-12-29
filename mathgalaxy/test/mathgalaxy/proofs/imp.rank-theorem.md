# 把 $f'$ 取作坐标，常秩推出其余分量只依赖 $y'$，再作平移式拉直
`imp.rank-theorem` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.mean-value-multi` 多元中值定理 + `thm.rank-row-col` 行秩 = 列秩 + `prop.det-invertible` 行列式非零与可逆性 → `cor.rank-theorem` 常秩定理

固定 $a\in U$，令 $r=\operatorname{rank}Df(a)$。

**第一步：选主元。** 先取 $r$ 个独立列，所得子矩阵的行秩等于列秩，所以能再取出 $r$ 个独立行，得到可逆子矩阵。重排坐标使 $D_{x'}f'(a)$ 可逆，其中 $x=(x',x'')\in\mathbb R^r\times\mathbb R^{n-r}$，$f=(f',f'')\in\mathbb R^r\times\mathbb R^{m-r}$。

**第二步：定义域坐标。** 令 $\Phi(x',x'')=(f'(x',x''),x'')$。其导数在 $a$ 处为

$$
D\Phi(a)=\begin{pmatrix}D_{x'}f'(a)&D_{x''}f'(a)\\0&I_{n-r}\end{pmatrix}.
$$

> 续见 proofs/imp.rank-theorem.2.md
