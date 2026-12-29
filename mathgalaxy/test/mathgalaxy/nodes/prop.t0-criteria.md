# T₀ 空间的闭包判据　`prop.t0-criteria`
用单点的闭包刻画 $T_0$
layer 5 · 命题 · 分离公理 · 拓扑学
[在星图里打开](../#n=prop.t0-criteria)　·　[节点索引](../index.md)

所属主题 · [T0 空间](./def.t0-space.md)

设 $X$ 是拓扑空间，$x,y\in X$。则 $x$ 与 $y$ 的开邻域族相同，当且仅当 $\overline{\{x\}}=\overline{\{y\}}$。

因此 $X$ 满足 $T_0$，当且仅当不同点的单点闭包不同。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.t0-criteria.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.t0-criteria.3.md)

refs: J. P. May, Finite Spaces and Larger Contexts, Definition 2.3.5, p. 20（只引开邻域族相同的等价关系，闭包判据由图内自证）, https://math.uchicago.edu/~may/REU2017/FiniteAugBOOK.pdf

## 说明
两个闭包不同，不表示它们不交。Sierpiński 空间中，$\overline{\{1\}}$ 是全空间，$\overline{\{0\}}=\{0\}$，前者包含后者。若进一步要求每个单点集都等于自己的闭包，便得到 $T_1$。

引用：`prop.t0-criteria`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
