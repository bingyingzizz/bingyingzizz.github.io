# 素数乘积的上界　`lem.primorial-bound`
不超过 $x$ 的素数之积小于 $4^x$
layer 27 · 引理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=lem.primorial-bound)　·　[节点索引](../index.md)

所属主题 · [素数计数函数](./def.prime-counting.md)

对每个实数 $x\ge1$ 有
$$\prod_{p\le x}p<4^x,$$
其中 $p$ 遍历素数，没有这样的素数时取空积。取对数，等价地有 $\theta(x)<x\log4$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.primorial-bound.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.primorial-bound.4.md)

refs: F. Al-Faisal, PM340 Number Theory notes, Lemma 7.14, p. 43（整数非严格上界；本条强归纳得严格不等式并推广到实数）, https://www.math.uwaterloo.ca/~f2alfais/notes/pm340-notes.pdf#page=43

## 说明
这个上界没有给出 $\theta(x)$ 的渐近主项，但已足以证明 $\theta(x)=O(x)$。它用于 `thm.chebyshev-estimate` 的上界，也用来控制 `thm.bertrand` 中较大的素因子。

引用：`lem.primorial-bound`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
