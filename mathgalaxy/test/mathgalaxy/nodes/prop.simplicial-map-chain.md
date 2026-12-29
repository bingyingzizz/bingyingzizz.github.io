# 单纯映射的函子性　`prop.simplicial-map-chain`
单纯映射给出链映射及同调同态
layer 26 · 命题 · 同调群 · 拓扑学
[在星图里打开](../#n=prop.simplicial-map-chain)　·　[节点索引](../index.md)

所属主题 · [单纯映射](./def.simplicial-map.md)

单纯映射 $f:K\to L$ 诱导连续映射 $|f|:|K|\to|L|$。按 `def.simplicial-map` 的定向与退化约定，$\partial f_\#=f_\#\partial$。因而 $f_*[z]=[f_\#z]$ 良定义，且保持恒等与复合。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.simplicial-approximation`](../nodes/thm.simplicial-approximation.md) 单纯逼近
- ⇒ [`prop.antipodal-degree`](../nodes/prop.antipodal-degree.md) 反射与对径映射的度

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.simplicial-map-chain.2.md)

refs: A. Hatcher, Algebraic Topology, §2.C, p. 177；§2.1, pp. 104–106（由顶点映射及边界公式推导）

引用：`prop.simplicial-map-chain`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
