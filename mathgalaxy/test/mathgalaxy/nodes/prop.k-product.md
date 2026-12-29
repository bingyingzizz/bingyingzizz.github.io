# k-化与积　`prop.k-product`
$k(kX \times Y) = k(X \times Y)$
layer 16 · 命题 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=prop.k-product)　·　[节点索引](../index.md)

所属主题 · [k-开、k-闭与 k-拓扑](./def.k-topology.md)

对任何 $X, Y \in \mathbf{Top}$，

$$k(kX \times Y) \;=\; k(X \times Y).$$

若 $Y$ 还**局部紧 Hausdorff**，则更强：

$$kX \times Y \;=\; k(X \times Y).$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.cg-cartesian-closed`](../nodes/prop.cg-cartesian-closed.md) 紧生成空间是笛卡尔闭的

- …另有出边，续页见 [第 4 页](./prop.k-product.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.k-product.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 2.27, p. 52

## 说明
一般情形下需对普通积再取一次 $k$；$Y$ 局部紧 Hausdorff 时，$k$ 与乘 $Y$ 可交换。紧生成空间范畴的积与纤维积见 `prop.cg-limits-colimits`。

引用：`prop.k-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
