# 集合的有向逆向极限　`def.inverse-limit-sets`　·　说明
根 `../`

唯一映射只能是 $y\mapsto(g_i(y))$，相容性保证它落在极限内。

把偏序集 $I$ 看作范畴，逆向系统就是图 $I^{\mathrm{op}}\to\mathbf{Set}$，上面的集合正是这张图的极限。$I$ 有向时，$I^{\mathrm{op}}$ 是余滤过范畴。以一般小范畴为指标的集合极限同样由相容族给出，见 `prop.set-top-ab-complete`。

各 $X_i$ 都非空时，逆向极限仍可能为空。例如取 $I=\mathbb N$，$X_n=\{m\in\mathbb N:m\ge n\}$，转移映射为包含，相容族必须是同一个不小于所有 $n$ 的自然数，这样的数不存在。
