# 反函数连续　`thm.monotone-inverse`
严格单调连续函数的反函数连续
layer 25 · 定理 · 连续与紧性 · 数学分析
[在星图里打开](../#n=thm.monotone-inverse)　·　[节点索引](../index.md)

设 $f$ 在区间 $I$ 上**严格单调**且连续。则

- $f(I)$ 是一个区间（$f$ 把区间映成区间）；
- $f : I \to f(I)$ 是双射，其反函数 $f^{-1} : f(I) \to I$ 也连续，而且**同向**单调（$f$ 增则 $f^{-1}$ 增）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.monotone-inverse.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.monotone-inverse.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, Corollary 3.6.3 and Proposition 3.6.6

## 说明
指数函数严格递增且连续，它的反函数是自然对数。正弦在整个实轴上取值重复，限制到 $[-\pi/2,\pi/2]$ 后才有反函数。相应的单调区间见 `prop.trig-principal-intervals`。单调函数在区间内点处的间断见 `prop.monotone-jumps`。

引用：`thm.monotone-inverse`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
