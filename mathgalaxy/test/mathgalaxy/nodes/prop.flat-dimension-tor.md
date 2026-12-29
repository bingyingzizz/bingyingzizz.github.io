# 平坦维数的挠积判据　`prop.flat-dimension-tor`
下一次挠积的消失刻画平坦维数上界
layer 32 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.flat-dimension-tor)　·　[节点索引](../index.md)

所属主题 · [平坦维数](./def.flat-dimension.md)

设 $M$ 为右 $R$-模，$n\ge0$。以下等价。

1. $\operatorname{fd} M\le n$。
2. 对每个左模 $N$ 和每个 $k>n$，$\operatorname{Tor}_k^R(M,N)=0$。
3. 对每个左模 $N$，$\operatorname{Tor}_{n+1}^R(M,N)=0$。

特别地，平坦维数为零恰好表示平坦，且 $\operatorname{fd}M\le\operatorname{pd}M$。换到反环即得左模版本。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.flat-dimension-tor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.flat-dimension-tor.4.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), Lemma 4.1.10, p. 94（平坦维数判据）

引用：`prop.flat-dimension-tor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
