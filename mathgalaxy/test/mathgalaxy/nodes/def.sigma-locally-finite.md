# 可数并的局部有限族　`def.sigma-locally-finite`
可数多个局部有限族之并
layer 8 · 定义 · 仿紧与单位分解 · 拓扑学
[在星图里打开](../#n=def.sigma-locally-finite)　·　[节点索引](../index.md)

特例 · [σ-离散族](./def.sigma-discrete-family.md)

$X$ 的一族子集 $\mathcal{A}$ 叫 **$\sigma$-局部有限的**，如果它是**可数多个**局部有限族之并：存在局部有限的族 $\mathcal{A}_{n}$（$n \ge 1$）使

$$\mathcal{A} = \bigcup_{n \ge 1} \mathcal{A}_{n}.$$

等价地，可把指标集分成至多可数层，使每层在全空间中局部有限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.sigma-locally-finite.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.sigma-locally-finite.3.md)

refs: R. Engelking, General Topology (revised ed.), §4.4, p. 280

## 说明
可数的是层数，每一层可以有不可数多个成员。整族却未必局部有限：在实线上把每个区间 $(-1/n,1/n)$ 单放一层，每个区间都含原点。更强的逐层离散条件见 `def.sigma-discrete-family`。

引用：`def.sigma-locally-finite`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
