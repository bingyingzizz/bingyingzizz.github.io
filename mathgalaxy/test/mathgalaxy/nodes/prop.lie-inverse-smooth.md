# 取逆映射的光滑性　`prop.lie-inverse-smooth`
光滑群乘法蕴含取逆光滑
layer 37 · 命题 · Lie 群 · 微分几何
[在星图里打开](../#n=prop.lie-inverse-smooth)　·　[节点索引](../index.md)

所属主题 · [Lie 群](./def.lie-group.md)

设群 $G$ 带有有限维光滑流形结构。若乘法 $G\times G\to G$ 光滑，则取逆映射光滑，故 $G$ 为 Lie 群。

## 为什么成立（入边，证明在 proofs/）
- [`thm.inverse-function`](../nodes/thm.inverse-function.md) 逆映射定理 + [`prop.differential-chain-rule`](../nodes/prop.differential-chain-rule.md) 切映射的链式法则 + [`def.group`](../nodes/def.group.md) 群：对 $(x,y)\mapsto(x,xy)$ 用逆映射定理　[proofs/imp.lie-inverse-smooth.md](../proofs/imp.lie-inverse-smooth.md)
- [`def.group`](../nodes/def.group.md) 群：用到了定义 群　[proofs/dep.lie-inverse-group.md](../proofs/dep.lie-inverse-group.md)

- …另有入边，续页见 [第 2 页](./prop.lie-inverse-smooth.2.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Problem 7-3, p. 171（习题，提示用映射 (g,h)↦(g,gh)）

引用：`prop.lie-inverse-smooth`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
