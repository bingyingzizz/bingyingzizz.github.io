# imp.real-uncountable · implication · draft translation

**① Construct nested closed intervals by trisection.** Set $I_0 := [0, 1]$. For $n\ge1$, suppose we have already chosen an interval of length $3^{-(n-1)}$, namely $I_{n-1} = [a_{n-1}, b_{n-1}]$. Divide it into three closed intervals of equal length: $T_1 = [a_{n-1}, a_{n-1}+h]$, $T_2 = [a_{n-1}+h, a_{n-1}+2h]$, and $T_3 = [a_{n-1}+2h, b_{n-1}]$, where $h = (b_{n-1}-a_{n-1})/3$. A point belongs to at most two of them, since adjacent intervals share only an endpoint. Thus $x_n$ lies outside at least one $T_j$. Set $I_n := T_j$, choosing $j$ to be the least index with $x_n \notin T_j$. Then $x_n \notin I_n$, the intervals are nested $I_0 \supseteq I_1 \supseteq I_2 \supseteq \cdots$, and the

> continued in proofs/imp.real-uncountable.en.3.md
