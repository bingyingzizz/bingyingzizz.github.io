# 面映射与退化映射的恒等式　`prop.simplicial-identities`
面映射与退化映射的恒等式
layer 12 · 命题 · 图与极限 · 范畴论
[在星图里打开](../#n=prop.simplicial-identities)　·　[节点索引](../index.md)

所属主题 · [单纯对象](./def.simplicial.md)

对单纯对象 $X$，记 $d_i=X(\delta^i)$、$s_i=X(\sigma^i)$。在各复合有定义的维数上，
$$d_i d_j=d_{j-1}d_i\quad(i<j),\qquad s_i s_j=s_{j+1}s_i\quad(i\le j),$$
$$d_i s_j=\begin{cases}s_{j-1}d_i&i<j,\\1&i\in\{j,j+1\},\\s_jd_{i-1}&i>j+1.\end{cases}$$

## 为什么成立（入边，证明在 proofs/）
- [`def.simplicial`](../nodes/def.simplicial.md) 单纯对象 + [`def.simplex-category`](../nodes/def.simplex-category.md) 单纯形范畴 + [`def.functor`](../nodes/def.functor.md) 函子：面映射与退化映射的恒等式　[proofs/imp.simplicial-identities.md](../proofs/imp.simplicial-identities.md)

- …另有入边，续页见 [第 2 页](./prop.simplicial-identities.2.md)

refs: Stacks Project, Simplicial Methods, §14.3, https://stacks.math.columbia.edu/tag/0169

引用：`prop.simplicial-identities`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
