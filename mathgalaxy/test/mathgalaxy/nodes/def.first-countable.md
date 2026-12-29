# 第一可数空间　`def.first-countable`
每点有可数局部基
layer 8 · 定义 · 收敛与紧性 · 拓扑学
[在星图里打开](../#n=def.first-countable)　·　[节点索引](../index.md)

相关性质与结果 · [第一可数空间的闭包判据](./prop.first-countable-closure.md)

设 $X$ 是拓扑空间。若对每个 $x\in X$ 都有一列含 $x$ 的开集 $B_1,B_2,\ldots$，使 $x$ 的任一邻域都包含某个 $B_n$，则称 $X$ **第一可数**。这样的开集族称为 $x$ 的**可数局部基**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.first-countable.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.first-countable.3.md)

refs: R. Sharifi, Point-Set Topology, Definition 4.1.1, p. 55

## 说明
将 $B_n$ 换成 $B_1\cap\cdots\cap B_n$，就得到递减的可数局部基。度量空间中可取半径 $1/n$ 的开球。闭包的序列判据见 `prop.first-countable-closure`。

引用：`def.first-countable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
