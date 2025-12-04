# frozen_string_literal: true

class MakeSlugNotNullable < ActiveRecord::Migration[7.1]
  def change
    # First, ensure all existing tasks have slugs
    Task.where(slug: nil).find_each do |task|
      task.send(:set_slug)
      task.save!(validate: false)
    end

    change_column_null :tasks, :slug, false
  end
end
