# 依次选择尚未使用的像
`imp.symmetric-group-order` · 推出 · strong 边 · 根 `../`

`def.permutation-group` 置换群与对称群 + `def.factorial` 阶乘 → `prop.symmetric-group-order` 对称群的阶

对称群的元素是从该集合到自身的双射。按固定顺序给 $n$ 个元素选择互不重复的像。第一步有 $n$ 种选择，每步比上一步少一种，直到最后只剩一种。每组选择恰好确定一个双射，反之每个双射都恰好出现一次，故总数为 $n!$。空集到自身只有空映射，对应 $0!=1$。

> 对每个非负整数 $n$，$|S_n|=n!$。
