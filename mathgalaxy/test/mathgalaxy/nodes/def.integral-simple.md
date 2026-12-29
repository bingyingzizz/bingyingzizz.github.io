# 简单函数的积分　`def.integral-simple`
简单函数的积分：加权和
layer 21 · 定义 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=def.integral-simple)　·　[节点索引](../index.md)

一般概念 · [非负函数的积分](./def.integral-nonneg.md)
相关性质与结果 · [简单函数积分的性质](./prop.simple-integral-props.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\varphi\in L^+$ 是非负有限值简单函数，写成 $\varphi=\sum_{j=1}^n a_j\chi_{E_j}$，其中 $a_j\in[0,\infty)$，$E_j\in\mathcal M$ 两两不交。未被这些集合覆盖的部分视作零值层。定义

$$\int\varphi\,d\mu:=\sum_{j=1}^n a_j\mu(E_j).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.integral-simple.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.integral-simple.3.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.1.6, p. 2；Folland, Real Analysis, §2.2

> 说明见 `notes/def.integral-simple.md`

引用：`def.integral-simple`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
