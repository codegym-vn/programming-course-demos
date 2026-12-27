// Cố ý sai: Go không có nạp chồng hàm
package main

func f() int { return 0 }

func f(x int) int { return x }

func main() { println(f()) }
