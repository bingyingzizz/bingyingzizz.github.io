# Lebesgue 集　`def.lebesgue-set`
Lebesgue 集 $L_f$
layer 29 · 定义 · 微分定理 · 实变函数+数学分析
[在星图里打开](../#n=def.lebesgue-set)　·　[节点索引](../index.md)

相关性质与结果 · [Lebesgue 集几乎处处](./thm.lebesgue-set-full.md)

设 $f \in L^1_{loc}$。定义

$$L_f := \{ x : \lim_{r\to0} \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - f(x)| dy = 0 \}$$

称为 $f$ 的 **Lebesgue 集**，其中 $m$ 是 $\mathbb R^n$ 上的 Lebesgue 测度。

## 它能推出什么 / 谁在用它
- ⇒ [`ex.shrinking-without-volume-bound`](../nodes/ex.shrinking-without-volume-bound.md) 相对体积退化时微分可失效

- …另有出边，续页见 [第 3 页](./def.lebesgue-set.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.lebesgue-set.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §6.1.3, p. 38（全空间可积情形）；G. B. Folland, Real Analysis, 2nd ed., §3.4, p. 97（公式 3.19 后的定义）

> 说明见 `notes/def.lebesgue-set.md`

引用：`def.lebesgue-set`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
