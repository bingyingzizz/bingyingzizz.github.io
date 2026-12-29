# 自由积的约化与泛性质　`prop.free-product-universal`
自由积的约化字唯一，两个因子上的同态唯一延拓
layer 19 · 命题 · 代数结构 · 抽象代数+范畴论
[在星图里打开](../#n=prop.free-product-universal)　·　[节点索引](../index.md)

所属主题 · [群的自由积](./def.free-product.md)

按 `def.free-product` 的规则，每个有限字有唯一的约化结果。乘法使 $A*B$ 成为群，$i_A,i_B$ 都是单同态。

对任意群 $H$ 和同态 $u:A\to H$、$v:B\to H$，存在唯一同态 $h:A*B\to H$ 满足
$$h\circ i_A=u,\qquad h\circ i_B=v.$$
因此 $A*B$ 连同 $i_A,i_B$ 是群范畴中的余积。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.free-product-universal.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.free-product-universal.5.md)

refs: A. Hatcher, Algebraic Topology, §1.2, Free Products of Groups, pp. 41–42

引用：`prop.free-product-universal`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
