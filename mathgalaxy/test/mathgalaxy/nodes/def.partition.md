# 分割　`def.partition`
分割与加细
layer 20 · 定义 · Riemann 积分 · 数学分析
[在星图里打开](../#n=def.partition)　·　[节点索引](../index.md)

设 $a < b$。闭区间 $[a, b]$ 的一个**分割**是一组有限点

$$P = \{ a = x_0 < x_1 < \cdots < x_n = b \}$$

第 $i$ 个小区间记 $I_i := [x_{i-1}, x_i]$，长度记 $\Delta x_i := x_i - x_{i-1}$。分割的**模**是

$$\|P\| := \max_{1 \le i \le n} \Delta x_i$$

若 $P \subseteq P'$（把 $P$ 的点全放进 $P'$，可能还添了新点），称 $P'$ 是 $P$ 的**加细**。任意两个分割 $P, Q$ 都有公共加细 $P \cup Q$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.partition.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.partition.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 5.1.1；Spivak, Calculus, Ch. 13

## 说明
对有界函数，所有下和与上和都在 $[-M(b-a),M(b-a)]$ 中，其中 $M$ 是绝对值的上界。实数完备性保证相应的确界存在。加细使下和不减、上和不增，便于在公共分割上比较两者。

引用：`def.partition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
