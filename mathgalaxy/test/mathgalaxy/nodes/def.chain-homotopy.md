# 链同伦　`def.chain-homotopy`
链同伦：两个链映射之间的「代数同伦」
layer 19 · 定义 · 同调群 · 拓扑学
[在星图里打开](../#n=def.chain-homotopy)　·　[节点索引](../index.md)

相关性质与结果 · [链同伦与诱导映射](./prop.chain-homotopy-induced.md)

设 $C = \{\, C_{n}, \partial_{n} \,\}$、$D = \{\, D_{n}, \partial_{n}' \,\}$ 是两个阿贝尔群的链复形，$f, g : C \to D$ 是链映射（即 $\partial' f = f \partial$）。

$f$ 与 $g$ 之间的一个**链同伦**是一族同态 $P_{n} : C_{n} \to D_{n+1}$，满足

$$\partial_{n+1}' P_{n} + P_{n-1} \partial_{n} = g_{n} - f_{n}.$$

对诱导映射的影响见 `prop.chain-homotopy-induced`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.chain-homotopy.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.chain-homotopy.3.md)

refs: A. Hatcher, Algebraic Topology, §2.1, p. 113（链同伦的定义及 Proposition 2.12）.

> 说明见 `notes/def.chain-homotopy.md`

引用：`def.chain-homotopy`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
