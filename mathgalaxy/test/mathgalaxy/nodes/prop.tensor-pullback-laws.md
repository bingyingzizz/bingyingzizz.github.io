# 张量拉回的运算律　`prop.tensor-pullback-laws`
张量场拉回的光滑性、复合律与张量积
layer 39 · 命题 · 向量场与 Lie 结构 · 微分几何
[在星图里打开](../#n=prop.tensor-pullback-laws)　·　[节点索引](../index.md)

所属主题 · [张量场的拉回](./def.tensor-pullback.md)

设 $F:N\to M$、$G:M\to P$ 是局部微分同胚。光滑张量场的拉回仍是光滑张量场，恒等映射的拉回是恒等。对 $P$ 上的张量场 $T$ 及 $M$ 上的张量场 $A,B$，拉回满足复合律并保持张量积，即
$$(G\circ F)^*T=F^*(G^*T),\qquad F^*(A\otimes B)=F^*A\otimes F^*B.$$
各式只涉及协变张量时，相应的映射只需光滑。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tensor-pullback-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.tensor-pullback-laws.4.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., pp. 320–321, Proposition 12.25（协变情形），Problem 12-10, p. 326（微分同胚情形的习题，局部形式由公式推导）

引用：`prop.tensor-pullback-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
