defmodule ShoddyPhoenix.JavaScriptTest do
  use ExUnit.Case, async: true

  # No test runs the JavaScript itself, because a test in a browser needs a
  # new dependency. These tests keep the two files of the browser together.

  @script "priv/static/shoddy_phoenix.js"
  @types "priv/static/shoddy_phoenix.d.ts"

  defp exports(path, pattern) do
    path |> File.read!() |> then(&Regex.scan(pattern, &1, capture: :all_but_first)) |> List.flatten() |> Enum.sort()
  end

  test "the type file gives a type for each function of the script, and for no other function" do
    functions = exports(@script, ~r/^export function (\w+)\(/m)
    types = exports(@types, ~r/^export function (\w+)\(/m)

    assert functions == ["keepDetailsOpen"]
    assert types == functions
  end

  test "the script imports no other file" do
    refute File.read!(@script) =~ ~r/^\s*import\s/m
  end
end
