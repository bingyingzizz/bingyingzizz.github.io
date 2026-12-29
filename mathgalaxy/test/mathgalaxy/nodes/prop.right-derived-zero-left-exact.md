# 零次右导出的左正合性　`prop.right-derived-zero-left-exact`
加法函子的零次右导出函子总是左正合
layer 31 · 命题 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=prop.right-derived-zero-left-exact)　·　[节点索引](../index.md)

所属主题 · [左/右导出函子](./def.right-derived-functor.md)

设 $F:\mathcal A\to\mathcal B$ 是阿贝尔范畴间的加法函子，$\mathcal A$ 有足够多内射对象。则对每个对象 $M$ 及 $n<0$，有 $R^nF(M)=0$，且 $R^0F$ 为左正合函子。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.right-derived-zero-left-exact.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./prop.right-derived-zero-left-exact.6.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Definition 7.2.7 and Theorem 7.2.8, pp. 130–131（这里对对象用逐项分裂的消解列证明）

## 说明
负次消失只针对放在零次的对象。若 $F$ 是恒等函子，$M$ 是非零内射对象，则 $M[1]$ 在负一次有唯一的非零项，故 $R^{-1}F(M[1])\cong M$。

引用：`prop.right-derived-zero-left-exact`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
