# 伴随双射的自然性　`prop.adjunction-naturality`
伴随双射在两个变量中的自然性
layer 10 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.adjunction-naturality)　·　[节点索引](../index.md)

所属主题 · [伴随函子](./def.adjoint.md)

设 $F\dashv G$，伴随双射为 $\Phi$。给定 $a:X'\to X$、$b:Y\to Y'$、$f:F(X)\to Y$ 和 $h:X\to G(Y)$，则
$$\Phi_{X',Y'}(bfF(a))=G(b)\Phi_{X,Y}(f)a,$$
$$\Phi^{-1}_{X',Y'}(G(b)ha)=b\Phi^{-1}_{X,Y}(h)F(a).$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.adjunction-triangles`](../nodes/prop.adjunction-triangles.md) 单位、余单位与三角等式

- …另有出边，续页见 [第 3 页](./prop.adjunction-naturality.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.adjunction-naturality.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.55

## 说明
第一个变量反变，第二个变量协变。把其中一个态射取成恒等就能分别读出两条自然性条件。

引用：`prop.adjunction-naturality`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
