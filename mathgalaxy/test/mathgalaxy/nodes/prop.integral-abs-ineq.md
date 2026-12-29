# 积分绝对值不等式　`prop.integral-abs-ineq`
$|\int f| \le \int |f|$
layer 33 · 命题 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=prop.integral-abs-ineq)　·　[节点索引](../index.md)

所属主题 · [可积 / L¹](./def.integrable.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $f \in L^1(\mu)$，则

$$| \int f d\mu | \le \int |f| d\mu$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.termwise-L1`](../nodes/thm.termwise-L1.md) L¹ 的逐项积分
- ⇒ [`prop.integral-gives-ac`](../nodes/prop.integral-gives-ac.md) 积分给出绝对连续测度

- …另有出边，续页见 [第 4 页](./prop.integral-abs-ineq.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.integral-abs-ineq.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.2.5, p. 5；Folland, Real Analysis, Prop. 2.22

## 说明
复值函数可以先乘以一个单位复数，使积分成为非负实数，再估计实部。

引用：`prop.integral-abs-ineq`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
