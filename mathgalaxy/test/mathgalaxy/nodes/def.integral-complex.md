# 复函数的积分　`def.integral-complex`
复值可积函数的 Lebesgue 积分
layer 25 · 定义 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=def.integral-complex)　·　[节点索引](../index.md)

相关性质与结果 · [全实轴上的仿射换元](./lem.integral-affine-real-line.md)

固定测度空间 $(X,\mathcal M,\mu)$。设可测函数 $f:X\to\mathbb C$，写 $f=u+iv$，其中实部 $u=\operatorname{Re} f$，虚部 $v=\operatorname{Im} f$。当 $u,v$ 均为实值可积函数时，定义

$$\int f\,d\mu:=\int u\,d\mu+i\int v\,d\mu.$$

右端两个实积分均为有限实数，定义见 `def.integral-real`。等价的可积性条件是 $\int|f|\,d\mu<\infty$，见 `prop.integrability-criteria`。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.integral-complex.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.integral-complex.4.md)

refs: J. K. Hunter, Lecture Notes on Measure Theory, §4.6, p. 50；G. B. Folland, Real Analysis, 2nd ed., §2.3, p. 53（复值函数积分定义）

> 说明见 `notes/def.integral-complex.md`

引用：`def.integral-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
