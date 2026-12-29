# 预测度　`def.premeasure`
集合环上的预测度
layer 20 · 定义 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=def.premeasure)　·　[节点索引](../index.md)

相关性质与结果 · [半开区间增量给出的预测度](./prop.ls-premeasure.md)

设 $\mathcal M$ 是非空集合环。若 $\mu:\mathcal M\to[0,+\infty]$ 满足 $\mu(\emptyset)=0$，且对每列两两不交的 $E_j\in\mathcal M$ 都有

$$\bigcup_j E_j\in\mathcal M\implies\mu\Bigl(\bigcup_j E_j\Bigr)=\sum_j\mu(E_j),$$

则称 $\mu$ 为 $\mathcal M$ 上的预测度。

## 它能推出什么 / 谁在用它
- 被 [`thm.caratheodory-uniqueness`](../nodes/thm.caratheodory-uniqueness.md) Carathéodory 扩张的唯一性 用

- …另有出边，续页见 [第 3 页](./def.premeasure.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.premeasure.2.md)

refs: Halmos, Measure Theory, §9；Folland, Real Analysis, §1.4

## 说明
半开区间增量给出的实例见 `prop.ls-premeasure`，扩张见 `prop.caratheodory-extension`。

引用：`def.premeasure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
