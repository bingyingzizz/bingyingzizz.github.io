# Markov 不等式　`prop.markov-integral`
Markov 不等式
layer 29 · 命题 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=prop.markov-integral)　·　[节点索引](../index.md)

若 $h$ 为非负可测函数，$t>0$，则
$$\mu(\{h\ge t\})\le t^{-1}\int h\,d\mu.$$
允许积分为正无穷。

## 为什么成立（入边，证明在 proofs/）
- [`def.integral-simple`](../nodes/def.integral-simple.md) 简单函数的积分 + [`prop.nonnegative-integral-order`](../nodes/prop.nonnegative-integral-order.md) 非负积分的单调性与零集不变性：以示性函数从下估计被积函数　[proofs/imp.markov-integral.md](../proofs/imp.markov-integral.md)
- [`def.lplus`](../nodes/def.lplus.md) 非负可测函数类：用到了定义 非负可测函数类　[proofs/dep.lplus-markov-integral.md](../proofs/dep.lplus-markov-integral.md)

- …另有入边，续页见 [第 2 页](./prop.markov-integral.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.markov-integral.3.md)

refs: Folland, Real Analysis, §2.4

引用：`prop.markov-integral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
