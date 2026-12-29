# imp.ordered-field-neighborhood-basis · implication · draft translation

Given a neighborhood $U$ of $x$, it contains an open set containing $x$. By `prop.order-topology-basis`, there is a basis element $I\subseteq U$ containing $x$, of the form $(a,b)$, $(-\infty,b)$, $(a,+\infty)$, or $K$. Take respectively
$$\varepsilon=\min\{x-a,b-x\},\quad b-x,\quad x-a,\quad 1,$$
These are all positive elements of $K$. If $|t-x|<\varepsilon$, then when the left endpoint $a$ is present we have $t>x-\varepsilon\ge a$, and when the right endpoint $b$ is present we have $t<x+\varepsilon\le b$. Therefore $B_\varepsilon(x)\subseteq I\subseteq U$.

[Chinese original](./imp.ordered-field-neighborhood-basis.md)
