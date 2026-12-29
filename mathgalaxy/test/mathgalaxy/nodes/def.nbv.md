# 规范有界变差函数　`def.nbv`
规范有界变差函数：右连续且 $F(-\infty) = 0$ 的有界变差函数
layer 21 · 定义 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=def.nbv)　·　[节点索引](../index.md)

相关性质与结果 · [积分得到的函数绝对连续且规范有界变差](./cor.integral-is-ac-nbv.md)

称 $BV$ 中右连续且满足 $F(-\infty)=0$ 的函数为**规范有界变差函数**。记

$$NBV=\{F\in BV:\;F(x+)=F(x)\ (x\in\mathbb R),\quad F(-\infty)=0\}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.nbv.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.nbv.3.md)

refs: Folland, Real Analysis, Theorem 3.29

## 说明
复值函数的右连续是指实部、虚部均右连续，也等价于 $\lim_{h\downarrow0}|F(x+h)-F(x)|=0$。归一化条件指 $\lim_{x\to-\infty}F(x)=0$。与有限复 Borel 测度的对应见 `thm.borel-measure-nbv`。

引用：`def.nbv`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
