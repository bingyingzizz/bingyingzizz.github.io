# 双复形　`def.bicomplex`
双复形
layer 17 · 定义 · 过滤与谱序列 · 同调代数
[在星图里打开](../#n=def.bicomplex)　·　[节点索引](../index.md)

相关性质与结果 · [全复形还是内射消解](./prop.total-complex-injective-resolution.md)

加法范畴中的**双复形**是以复形为项的上链复形。写出两个方向的微分
$$d:K^{p,q}\to K^{p+1,q},\qquad d':K^{p,q}\to K^{p,q+1}.$$
要求 $d^2=(d')^2=0$，并且 $d'd=dd'$。

## 它能推出什么 / 谁在用它
- 被 [`def.tensor-complex`](../nodes/def.tensor-complex.md) 复形的张量积 用

- …另有出边，续页见 [第 3 页](./def.bicomplex.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.bicomplex.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Definition 7.2.17 and Exercise 7.32, p. 134

## 说明
把两个次数相加并选定微分的符号得到 `def.total-complex`。由双复形的两种过滤计算总上同调，见 `prop.bicomplex-spectral`。

引用：`def.bicomplex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
