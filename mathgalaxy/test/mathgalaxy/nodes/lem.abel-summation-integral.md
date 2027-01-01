# Abel 分部求和的积分形式　`lem.abel-summation-integral`
Abel 分部求和：有限加权点和的积分形式
layer 32 · 引理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=lem.abel-summation-integral)　·　[节点索引](../index.md)

所属主题 · [Abel 求和（分部求和）](./lem.abel-summation.md)

设 $a\le b$ 为实数，$a\le t_1<\cdots<t_N\le b$ 为有限个实点（允许 $N=0$），$c_1,\ldots,c_N\in\mathbb C$，$f\in C^1([a,b];\mathbb C)$。定义阶梯函数 $A(t)=\sum_{t_j\le t}c_j$。则
$$\sum_{j=1}^{N}c_j f(t_j)=A(b)f(b)-\int_a^b A(t)f'(t)\,\mathrm dt.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.abel-summation-integral.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.abel-summation-integral.3.md)

refs: T. M. Apostol, Introduction to Analytic Number Theory, §4.3, Theorems 4.2–4.3, pp. 76–79（由原有限求和证明抽取；本条证明用现有离散 Abel 恒等式）

> 说明见 `notes/lem.abel-summation-integral.md`

引用：`lem.abel-summation-integral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
