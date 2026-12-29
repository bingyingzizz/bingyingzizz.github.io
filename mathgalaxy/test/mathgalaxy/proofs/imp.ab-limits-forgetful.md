# 由遗忘函子逐项计算极限
`imp.ab-limits-forgetful` · 推出 · strong 边 · 根 `../`

`def.abelian-group-object` 阿贝尔群对象 + `def.limit` 极限/余极限 + `def.product` 积 / 余积 + `def.forgetful-functor` 遗忘函子 → `prop.ab-limits-forgetful` Ab(C) 的极限

记 $U:\mathrm{Ab}(\mathcal C)\to\mathcal C$ 为遗忘函子。对小图 $D:I\to\mathrm{Ab}(\mathcal C)$，在 $\mathcal C$ 中取 $L=\varprojlim UD$，以 $p_i$ 记极限投影。按 `def.abelian-group-object`，设第 $i$ 个群对象的乘法、单位和取逆分别为 $m_i,e_i,s_i$。

因图中箭头保持三种运算，$m_i(p_i\times p_i)$、$e_i$ 和 $s_i p_i$ 各自组成锥。由 `def.limit` 的泛性质，存在唯一的 $m:L\times L\to L$、$e:1\to L$ 和 $s:L\to L$ 满足
$$p_i m=m_i(p_i\times p_i),\qquad p_i e=e_i,\qquad p_i s=s_i p_i.$$
每条群公理及交换律的两边复合任意 $p_i$ 后相等，因为它们在 $D(i)$ 中成立。投影族联合单，故这些等式在 $L$ 上成立，各 $p_i$ 也是群对象的态射。

> 续见 proofs/imp.ab-limits-forgetful.2.md
