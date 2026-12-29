# 映射锥　`def.mapping-cone`
上链映射的映射锥
layer 21 · 定义 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=def.mapping-cone)　·　[节点索引](../index.md)

设 $K,L$ 是加法范畴中的上链复形。上链映射 $f : K \to L$ 的**映射锥**是复形

$$M(f)^{n} := K^{n+1} \oplus L^{n}, \qquad d_{M(f)}^{n} := \begin{pmatrix} -d_{K}^{n+1} & 0 \\ f^{n+1} & d_{L}^{n} \end{pmatrix}$$

（按 $K^{n+1} \oplus L^{n}$ 分块作用在列向量上：左上是 $K$ 的微分变号，右下是 $L$ 的微分，左下是 $f$ 在 $n+1$ 次的分量；由 $f$ 与微分交换得 $d^{2} = 0$。）含入 $L\to M(f)$ 与投影 $M(f)\to K[1]$ 都是上链映射，其中平移 $K[1]$ 的微分是 $-d_K$，见 `def.complex-shift`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.mapping-cone.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.mapping-cone.3.md)

refs: Weibel, An Introduction to Homological Algebra, Ch. 1 §1.5；Le Stum, An introduction to condensed mathematics, §7.1

> 说明见 `notes/def.mapping-cone.md`

引用：`def.mapping-cone`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
