# 连通和　`def.connected-sum`　·　续页（第 2 页）
[在星图里打开](../#n=def.connected-sum)　·　第 1 页 [nodes/def.connected-sum.md](./def.connected-sum.md)

## 陈述（续）
设 $M,N$ 是同维连通无边界拓扑流形，维数 $n\ge1$。在两者的图卡内各选一个闭坐标球 $B_M,B_N$，使略大的同心闭球仍落在相应坐标域内。挖去球的内部，得带边界流形 $M^\circ,N^\circ$，边界均同胚于 $S^{n-1}$。

给定边界同胚 $h:\partial M^\circ\to\partial N^\circ$，相应的**连通和**是商空间
$$M\#_h N=(M^\circ\sqcup N^\circ)/(x\sim h(x),\ x\in\partial M^\circ).$$
若两流形已定向且要保留两边的定向，规定 $h$ 反转诱导的边界定向（仅在标准坐标球及其外侧环带模型中使用通常光滑结构，方向由原流形局部定向决定；在挖球部分按外向向量在前规定边界定向。一维时两端点符号相反。不要求整个拓扑流形具有光滑结构）。选择明确时简记 $M\# N$。

> 续见 [nodes/def.connected-sum.3.md](./def.connected-sum.3.md)
