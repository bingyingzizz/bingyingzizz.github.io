# 最佳逼近与投影公式　`thm.projection-formula`　·　续页（第 2 页）
[在星图里打开](../#n=thm.projection-formula)　·　第 1 页 [nodes/thm.projection-formula.md](./thm.projection-formula.md)

## 陈述（续）
设 $V$ 为内积空间，$U \subseteq V$ 为有限维子空间，$P_U$ 为到 $U$ 的正交投影，$v \in V$。则

**(1) 最佳逼近性**：$\|v - P_U v\| \le \|v - u\|$ 对一切 $u \in U$ 成立，等号仅当 $u = P_U v$；

**(2) 显式公式**：若 $(e_1, \ldots, e_k)$ 是 $U$ 的标准正交基，则

$$P_U v = \sum_{j=1}^{k} \langle v, e_j \rangle\, e_j, \qquad \|v\|^{2} = \|P_U v\|^{2} + \|v - P_U v\|^{2} \ge \sum_{j=1}^{k} |\langle v, e_j \rangle|^{2}$$

（最后一条叫 **Bessel 不等式**。内积对第一变元线性。）

> 续见 [nodes/thm.projection-formula.3.md](./thm.projection-formula.3.md)
