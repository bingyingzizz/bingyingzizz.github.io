# 对不交并分别求和并控制绝对值
`imp.measure-difference-signed` · 推出 · strong 边 · 根 `../`

`def.measure` 测度 + `def.signed-measure` 符号测度 → `prop.measure-difference-signed` 正测度之差构造符号测度

不妨设 $\mu_2(X)<\infty$，另一情形交换两项后取负。于是差在空集上为零，且不会取负无穷。对两两不交的 $E_j$，若 $\mu_1(\bigcup_j E_j)<\infty$，则各项差的绝对值之和至多为两个测度在并集上的值之和，故级数绝对收敛，逐项相减得到可数可加性。若前者无穷，第一列的部分和趋于正无穷，第二列的部分和趋于有限值，故差的部分和趋于正无穷，仍等于并集上的差。
