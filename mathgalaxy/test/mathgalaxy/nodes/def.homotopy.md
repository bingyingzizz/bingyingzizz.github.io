# 同伦　`def.homotopy`
同伦
layer 18 · 定义 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=def.homotopy)　·　[节点索引](../index.md)

相关性质与结果 · [零伦态射理想](./prop.homotopy-ideal.md)

设 $K,L$ 是加法范畴中的上链复形。复形态射 $f, g : K \to L$ 叫**同伦的**，如果存在一族态射

$$s^{n} : K^{n} \longrightarrow L^{n-1}$$

使得对每个 $n$，

$$f^{n} - g^{n} \;=\; s^{n+1} \circ d_{K}^{n} + d_{L}^{n-1} \circ s^{n}$$

记 $f \sim g$，$s$ 叫一个**同伦**。与 $0$ 同伦的态射叫**零伦的**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.homotopy.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.homotopy.3.md)

refs: Weibel, An Introduction to Homological Algebra, Ch. 1 §1.4；Le Stum, An introduction to condensed mathematics, §7.1

## 说明
同伦关系与加法、复合的相容性见 `prop.homotopy-ideal`。

这里的 $s$ 是降一次的代数映射，不要求与微分交换。连续映射之间的同伦见 `def.homotopy-maps`，它在奇异链上诱导的是 `def.chain-homotopy`。

引用：`def.homotopy`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
