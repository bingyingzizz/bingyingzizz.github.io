# 纤维丛　`def.fiber-bundle`
光滑纤维丛：局部光滑乘积与结构群
layer 26 · 定义 · 流形与向量丛 · 微分几何
[在星图里打开](../#n=def.fiber-bundle)　·　[节点索引](../index.md)

一般概念 · [拓扑纤维丛](./def.topological-fiber-bundle.md)

设 $E,B,F$ 为光滑流形，$F$ 非空。光滑满射 $\pi:E\to B$ 称为以 $F$ 为纤维的**光滑纤维丛**，若每个 $b\in B$ 都有开邻域 $U$ 和微分同胚
$$\Phi:\pi^{-1}(U)\longrightarrow U\times F,\qquad \operatorname{pr}_1\circ\Phi=\pi|_{\pi^{-1}(U)}.$$
称 $B$ 为底，$E$ 为总空间，$\pi^{-1}(b)$ 为纤维，$\Phi$ 为局部平凡化。两平凡化间的换图具有形式 $(b,y)\mapsto(b,h_{\alpha\beta}(b,y))$，其中 $h_{\alpha\beta}$ 联合光滑，每个 $h_{\alpha\beta}(b,-)$ 为微分同胚。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.fiber-bundle.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.fiber-bundle.3.md)

refs: Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes, §27.1

> 说明见 `notes/def.fiber-bundle.md`

引用：`def.fiber-bundle`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
