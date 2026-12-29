# 集合上的积分　`def.integral-over-set`
$\int_E f\,\mathrm{d}\mu$：可测集上的 Lebesgue 积分
layer 26 · 定义 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=def.integral-over-set)　·　[节点索引](../index.md)

相关性质与结果 · [何时两个函数积分处处相同](./prop.integrals-equal-iff.md)

设 $(X,\mathcal M,\mu)$ 是测度空间，$E\in\mathcal M$，$f$ 可测。若 $f\ge0$，定义

$$\int_E f\,d\mu:=\int f\mathbf1_E\,d\mu\in[0,\infty].$$

若 $f$ 取扩充实值，只须 $\int_E f^+$ 与 $\int_E f^-$ 中至少一个有限，就定义 $\int_E f:=\int_E f^+-\int_E f^- =\int(f\mathbf1_E)$，约定 $0\cdot(\pm\infty)=0$。若 $f$ 取复值，只须 $\int_E |f|<\infty$，按 $f\mathbf1_E$ 的复积分定义之。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.integral-over-set.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.integral-over-set.3.md)

refs: Folland, Real Analysis, §2.3

> 说明见 `notes/def.integral-over-set.md`

引用：`def.integral-over-set`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
