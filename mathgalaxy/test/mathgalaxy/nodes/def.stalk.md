# 茎与芽　`def.stalk`
茎与芽
layer 13 · 定义 · 层与拓扑 · 范畴论
[在星图里打开](../#n=def.stalk)　·　[节点索引](../index.md)

设 $X$ 是拓扑空间，$T$ 是 $X$ 上的集合值预层，$x\in X$。$T$ 在 $x$ 处的茎是沿 $x$ 的开邻域（反包含为序）取的滤过余极限：
$$T_x=\varinjlim_{U\ni x}T(U).$$
具体地，元素是局部截面 $s\in T(U)$ 的芽 $s_x$。对于另一个截面 $t\in T(V)$，两芽相同当且仅当存在开邻域 $x\in W\subseteq U\cap V$ 使 $s|_W=t|_W$。预层态射 $u:T\to T'$ 诱导茎映射 $u_x:T_x\to T'_x$，把 $s_x$ 送到 $u_U(s)_x$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.stalk.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.stalk.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), pp. 81–82, Example 2 and Exercise 3.53（茎为点的逆像；共同邻域描述由滤过余极限定义）

> 说明见 `notes/def.stalk.md`

引用：`def.stalk`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
