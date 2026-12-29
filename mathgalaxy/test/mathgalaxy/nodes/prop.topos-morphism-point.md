# 点给出的拓扑斯态射　`prop.topos-morphism-point`
$x : \mathbf{1} \to X$ 给出 $(x_{*}E)(U) = E$（$x \in U$）与 $x^{-1}\mathcal{F} = \mathcal{F}_{x}$
layer 23 · 命题 · 拓扑斯 · 范畴论
[在星图里打开](../#n=prop.topos-morphism-point)　·　[节点索引](../index.md)

所属主题 · [拓扑斯的态射](./def.topos-morphism.md)

设 $X$ 是拓扑空间、$x : \mathbf{1} \to X$ 是一个点。则它给出的拓扑斯态射满足

$$(x_*E)(U)=\begin{cases}E&x\in U,\\\{*\}&x\notin U,\end{cases}\qquad x^{-1}\mathcal F\cong\mathcal F_x.$$

这里 $E$ 是集合，$\mathcal F$ 是 $X$ 上的集合层。一般地，取茎的逆像函子不一定有左伴随。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.topos-morphism-point.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.topos-morphism-point.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Exercises 3.53, 3.56, pp. 82–83（无左伴随的反例为自证）

> 说明见 `notes/prop.topos-morphism-point.md`

引用：`prop.topos-morphism-point`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
